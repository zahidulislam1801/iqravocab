package com.iqravocab.compose

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

internal val Maroon = Color(0xFF7A1431)
internal val MaroonLight = Color(0xFFA32A4A)
internal val Gold = Color(0xFFE5D3A8)
internal val Paper = Color(0xFFFBF5E8)
internal val Ink = Color(0xFF2B1B14)
internal val InkSoft = Color(0xFF6E5A4E)
internal val CardShape = RoundedCornerShape(14.dp)

@Composable
fun IqraTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = lightColorScheme(primary = Maroon, background = Paper, surface = Color.White, onSurface = Ink),
        content = content,
    )
}

@Composable
private fun CardBox(onClick: () -> Unit, content: @Composable ColumnScope.() -> Unit) {
    Surface(
        shape = CardShape,
        color = Color.White,
        border = BorderStroke(1.dp, Gold),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(Modifier.clickable(onClick = onClick).padding(16.dp), content = content)
    }
}

@Composable
internal fun MainButton(text: String, enabled: Boolean, modifier: Modifier, onClick: () -> Unit) {
    Box(
        modifier
            .alpha(if (enabled) 1f else 0.4f)
            .clip(CardShape)
            .background(Brush.linearGradient(listOf(Maroon, MaroonLight)))
            .clickable(enabled = enabled, onClick = onClick)
            .heightIn(min = 48.dp),
        contentAlignment = Alignment.Center,
    ) { Text(text, color = Color.White, fontWeight = FontWeight.Bold) }
}

/** The second kind of button: a white card with the gold border. */
@Composable
internal fun PlainButton(text: String, enabled: Boolean, modifier: Modifier, onClick: () -> Unit) {
    Box(
        modifier
            .alpha(if (enabled) 1f else 0.4f)
            .clip(CardShape)
            .background(Color.White)
            .border(1.dp, Gold, CardShape)
            .clickable(enabled = enabled, onClick = onClick)
            .heightIn(min = 48.dp),
        contentAlignment = Alignment.Center,
    ) { Text(text, color = Maroon, fontWeight = FontWeight.Bold) }
}

@Composable
private fun Header(title: String, onBack: (() -> Unit)?) {
    Row(
        Modifier.fillMaxWidth().background(Maroon).heightIn(min = 56.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (onBack != null) {
            Box(Modifier.clickable(onClick = onBack).heightIn(min = 56.dp).padding(horizontal = 16.dp), contentAlignment = Alignment.Center) {
                Text("←", color = Color.White, fontSize = 22.sp)
            }
        }
        Text(title, color = Color.White, fontSize = 18.sp, fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = if (onBack == null) 16.dp else 0.dp))
    }
}

@Composable
private fun CardList(content: androidx.compose.foundation.lazy.LazyListScope.() -> Unit) {
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
        content = content,
    )
}

@Composable
fun App() {
    val context = LocalContext.current.applicationContext
    val loaded by produceState<Result<Library>?>(null) {
        value = withContext(Dispatchers.IO) { runCatching { loadLibrary(context) } }
    }
    Column(Modifier.fillMaxSize().background(Paper)) {
        val result = loaded
        val library = result?.getOrNull()
        when {
            result == null -> { Header("IQRA VOCAB", null); Text("Loading…", Modifier.padding(16.dp)) }
            library == null -> { Header("IQRA VOCAB", null); Text("Could not load the words: ${result.exceptionOrNull()?.message}", Modifier.padding(16.dp)) }
            else -> Screens(library)
        }
    }
}

/* Where we are: book -1 = home; set -1 = the book's sets; word -1 = the set's word list.
   The search text is kept while a found word is open, so Back returns to the results. */
@Composable
private fun ColumnScope.Screens(library: Library) {
    var book by rememberSaveable { mutableIntStateOf(-1) }
    var set by rememberSaveable { mutableIntStateOf(-1) }
    var word by rememberSaveable { mutableIntStateOf(-1) }
    var query by rememberSaveable { mutableStateOf("") }
    var fromSearch by rememberSaveable { mutableStateOf(false) }
    var cards by rememberSaveable { mutableStateOf(false) } // flash cards of the open set
    val size = library.setSize
    val keeper = rememberSaveableStateHolder()

    val back: () -> Unit = {
        when {
            // leaving the cards forgets the round, as on the website: the next visit starts fresh
            cards -> { cards = false; keeper.removeState("$book/$set/f") }
            word >= 0 && fromSearch -> { word = -1; set = -1; book = -1; fromSearch = false }
            word >= 0 -> word = -1
            set >= 0 -> set = -1
            book >= 0 -> book = -1
            else -> query = ""
        }
    }
    BackHandler(enabled = book >= 0 || query.isNotEmpty(), onBack = back)

    val current = library.books.getOrNull(book)
    keeper.SaveableStateProvider("$book/$set/${if (cards) "f" else if (word >= 0) "w" else "l"}") {
        when {
            current == null -> {
                Header("IQRA VOCAB", null)
                OutlinedTextField(
                    value = query,
                    onValueChange = { query = it },
                    label = { Text("Search word, meaning or Bangla") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth().padding(start = 16.dp, end = 16.dp, top = 12.dp),
                )
                if (query.isBlank()) {
                    CardList {
                        itemsIndexed(library.books) { i, b ->
                            CardBox({ book = i }) {
                                Text(b.name, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                                Text("${b.words.size} words", color = InkSoft)
                            }
                        }
                    }
                } else {
                    val hits = remember(query) { search(library, query) }
                    CardList {
                        if (hits.isEmpty()) item { Text("No word found.", color = InkSoft) }
                        itemsIndexed(hits) { _, h ->
                            val w = library.books[h.book].words[h.index]
                            CardBox({ book = h.book; set = h.index / size; word = h.index; fromSearch = true }) {
                                Text(w.w, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                                Text(w.meaning, color = InkSoft)
                                Text(library.books[h.book].name, color = Maroon, fontSize = 12.sp)
                            }
                        }
                    }
                }
            }
            set < 0 -> {
                Header(current.name, back)
                val sets = remember(book) { current.words.chunked(size) }
                CardList {
                    itemsIndexed(sets) { i, list ->
                        CardBox({ set = i }) {
                            Text("Set ${i + 1}", fontSize = 18.sp, fontWeight = FontWeight.Bold)
                            Text("${list.first().w.lowercase()} — ${list.last().w.lowercase()} · ${list.size} words", color = InkSoft)
                        }
                    }
                }
            }
            cards -> {
                Header("Flash cards · Set ${set + 1}", back)
                val start = set * size
                val positions = (start until minOf(start + size, current.words.size)).toList()
                FlashCards(current.words, positions, Modifier.weight(1f))
            }
            word < 0 -> {
                Header("${current.name} · Set ${set + 1}", back)
                val start = set * size
                val list = current.words.subList(start, minOf(start + size, current.words.size))
                CardList {
                    item { MainButton("Flash cards", true, Modifier.fillMaxWidth()) { cards = true } }
                    itemsIndexed(list) { i, w ->
                        CardBox({ word = start + i }) {
                            Text(w.w.lowercase(), fontSize = 18.sp, fontWeight = FontWeight.Bold)
                            Text(w.meaning, color = InkSoft)
                            Text(w.bn, color = Maroon)
                        }
                    }
                }
            }
            else -> {
                val index = word.coerceAtMost(current.words.lastIndex)
                Header("${index + 1} / ${current.words.size} · ${current.name}", back)
                // key: a new word starts scrolled to the top
                key(index) { WordDetail(current.words[index], Modifier.weight(1f)) }
                Row(Modifier.fillMaxWidth().padding(16.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    MainButton("Previous", index > 0, Modifier.weight(1f)) { word = index - 1; set = (index - 1) / size }
                    MainButton("Next", index < current.words.lastIndex, Modifier.weight(1f)) { word = index + 1; set = (index + 1) / size }
                }
            }
        }
    }
}

@Composable
private fun WordDetail(w: Word, modifier: Modifier) {
    SelectionContainer(modifier) {
        Column(
            Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            Text(w.w.lowercase(), fontSize = 34.sp, fontWeight = FontWeight.Bold)
            Text(listOf(w.type, w.pron).filter { it.isNotBlank() }.joinToString("  /  "), color = InkSoft)
            Text(w.meaning, fontSize = 18.sp)
            Text(w.bn, fontSize = 18.sp, color = Maroon)
            w.examples.forEach {
                Surface(shape = CardShape, color = Color.White, border = BorderStroke(1.dp, Gold), modifier = Modifier.fillMaxWidth()) {
                    Text(it, Modifier.padding(14.dp))
                }
            }
        }
    }
}

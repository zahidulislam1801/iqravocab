package com.iqravocab.compose

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val DeckSaver = listSaver<Deck, Int>(save = { it.toNumbers() }, restore = { Deck.fromNumbers(it) })

/** Flash cards for one set. [cards] are word positions inside [words]. */
@Composable
fun FlashCards(words: List<Word>, cards: List<Int>, modifier: Modifier) {
    var deck by rememberSaveable(stateSaver = DeckSaver) { mutableStateOf(Deck(cards)) }
    var flipped by rememberSaveable { mutableStateOf(false) }
    fun show(next: Deck) { deck = next; flipped = false }

    Column(modifier.fillMaxWidth().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        if (deck.done) {
            Column(
                Modifier.weight(1f).fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(12.dp, Alignment.CenterVertically),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                val missed = deck.missed
                Text("${deck.got} / ${deck.cards.size}", fontSize = 40.sp, fontWeight = FontWeight.Bold, color = Maroon)
                Text(if (missed.isEmpty()) "Perfect round" else "Deck finished", fontSize = 20.sp, fontWeight = FontWeight.Bold)
                Text(
                    if (missed.isEmpty()) "You knew every card in this deck."
                    else "You knew ${deck.got} cards. ${missed.size} still need another look.",
                    textAlign = TextAlign.Center,
                )
                if (missed.isNotEmpty()) {
                    MainButton("Review ${missed.size} missed", true, Modifier.fillMaxWidth()) { show(Deck(missed)) }
                }
                PlainButton("Restart all", true, Modifier.fillMaxWidth()) { show(Deck(cards)) }
            }
        } else {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text("${deck.index + 1} / ${deck.cards.size}", color = InkSoft)
                Text("✓ ${deck.got}   ↻ ${deck.again}", color = InkSoft)
            }
            val angle by animateFloatAsState(if (flipped) 180f else 0f, label = "flip")
            Surface(
                shape = CardShape,
                color = Color.White,
                border = BorderStroke(1.dp, Gold),
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .graphicsLayer { rotationY = angle; cameraDistance = 12f * density }
                    .pointerInput(deck) {
                        var moved = 0f
                        detectHorizontalDragGestures(
                            onDragStart = { moved = 0f },
                            onDragEnd = {
                                if (moved < -56.dp.toPx()) show(deck.step(1))
                                else if (moved > 56.dp.toPx()) show(deck.step(-1))
                            },
                        ) { _, amount -> moved += amount }
                    },
            ) {
                val word = words[deck.cards[deck.index]]
                Box(Modifier.fillMaxSize().clickable { flipped = !flipped }) {
                    if (angle <= 90f) Front(word)
                    // the back is turned once more so that it does not read mirrored
                    else Box(Modifier.fillMaxSize().graphicsLayer { rotationY = 180f }) { key(deck.index) { Back(word) } }
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                PlainButton("Previous", deck.index > 0, Modifier.weight(1f)) { show(deck.step(-1)) }
                PlainButton("Next", deck.index < deck.cards.lastIndex, Modifier.weight(1f)) { show(deck.step(1)) }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                PlainButton("↻ Still learning", true, Modifier.weight(1f)) { show(deck.rate(false)) }
                MainButton("✓ Got it", true, Modifier.weight(1f)) { show(deck.rate(true)) }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                PlainButton("Shuffle", true, Modifier.weight(1f)) { show(deck.shuffled()) }
                PlainButton("Restart", true, Modifier.weight(1f)) { show(Deck(cards)) }
            }
        }
    }
}

@Composable
private fun Front(w: Word) {
    Column(
        Modifier.fillMaxSize().padding(20.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Text(w.w.lowercase(), fontSize = 34.sp, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center)
        Text(listOf(w.type, w.pron).filter { it.isNotBlank() }.joinToString("  /  "), color = InkSoft)
        Text("Tap the card to see the meaning", Modifier.padding(top = 24.dp), color = InkSoft, fontSize = 13.sp)
    }
}

@Composable
private fun Back(w: Word) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        Text(w.w.lowercase(), fontSize = 26.sp, fontWeight = FontWeight.Bold)
        Text(w.meaning, fontSize = 18.sp)
        Text(w.bn, fontSize = 18.sp, color = Maroon)
        w.examples.forEach { Text(it, color = InkSoft) }
    }
}

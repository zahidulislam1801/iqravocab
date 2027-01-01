package com.iqravocab.compose

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

data class Word(
    val w: String,
    val pron: String,
    val type: String,
    val meaning: String,
    val bn: String,
    val examples: List<String>,
)

data class Book(val id: String, val name: String, val words: List<Word>)

data class Library(val setSize: Int, val books: List<Book>)

data class Hit(val book: Int, val index: Int)

private fun <T> JSONArray.list(get: (JSONArray, Int) -> T): List<T> = List(length()) { get(this, it) }

/** Reads assets/words.json (made by tools/export_native_words.js). */
fun loadLibrary(context: Context): Library {
    val root = JSONObject(context.assets.open("words.json").bufferedReader().use { it.readText() })
    val books = root.getJSONArray("books").list { a, i ->
        val b = a.getJSONObject(i)
        Book(
            id = b.getString("id"),
            name = b.getString("name"),
            words = b.getJSONArray("words").list { ws, j ->
                val x = ws.getJSONArray(j)
                Word(
                    w = x.getString(0),
                    pron = x.getString(1),
                    type = x.getString(2),
                    meaning = x.getString(3),
                    bn = x.getString(4),
                    examples = x.getJSONArray(5).list { e, k -> e.getString(k) },
                )
            },
        )
    }
    return Library(root.getInt("setSize"), books)
}

/** Words that start with the text come first, then words or meanings that contain it. */
fun search(library: Library, text: String, limit: Int = 100): List<Hit> {
    val q = text.trim()
    if (q.isEmpty()) return emptyList()
    val first = ArrayList<Hit>()
    val rest = ArrayList<Hit>()
    library.books.forEachIndexed { b, book ->
        book.words.forEachIndexed { i, word ->
            if (word.w.startsWith(q, ignoreCase = true)) first.add(Hit(b, i))
            else if (word.w.contains(q, true) || word.meaning.contains(q, true) || word.bn.contains(q)) rest.add(Hit(b, i))
        }
    }
    return (first + rest).take(limit)
}

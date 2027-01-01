package com.iqravocab.compose

/** A flash-card round, with the same rules as the website: cards in order, each rated
    "Got it" or "Still learning"; rating the last card ends the round; unrated cards count as missed. */
data class Deck(
    val cards: List<Int>,
    val index: Int = 0,
    val rated: Map<Int, Boolean> = emptyMap(), // position in cards -> got it
    val done: Boolean = false,
) {
    val got: Int get() = rated.values.count { it }
    val again: Int get() = rated.values.count { !it }
    val missed: List<Int> get() = cards.filterIndexed { i, _ -> rated[i] != true }

    fun step(by: Int): Deck = if (done || index + by !in cards.indices) this else copy(index = index + by)

    fun rate(gotIt: Boolean): Deck {
        if (done) return this
        val next = copy(rated = rated + (index to gotIt))
        return if (index < cards.lastIndex) next.copy(index = index + 1) else next.copy(done = true)
    }

    fun shuffled(): Deck = Deck(cards.shuffled())

    /** Flat numbers, so the round survives the phone being turned or the app being paused. */
    fun toNumbers(): List<Int> =
        listOf(index, if (done) 1 else 0, cards.size) + cards + rated.flatMap { listOf(it.key, if (it.value) 1 else 0) }

    companion object {
        fun fromNumbers(n: List<Int>): Deck {
            val size = n[2]
            return Deck(
                cards = n.subList(3, 3 + size).toList(),
                index = n[0],
                done = n[1] == 1,
                rated = n.drop(3 + size).chunked(2).associate { it[0] to (it[1] == 1) },
            )
        }
    }
}

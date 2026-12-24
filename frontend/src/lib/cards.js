const SUITS = ['♠', '♥', '♦', '♣'];
const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

const HANDS = ['High card — bluff it.', 'One pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'STRAIGHT FLUSH 🤯'];

export function dealCards() {
  const deck = [];
  RANKS.forEach((r, ri) => SUITS.forEach((s) => deck.push({ r, ri, s })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const hand = deck.slice(0, 5);
  const counts = {};
  hand.forEach((c) => (counts[c.r] = (counts[c.r] || 0) + 1));
  const groups = Object.values(counts).sort((a, b) => b - a);
  const flush = hand.every((c) => c.s === hand[0].s);
  const idx = hand.map((c) => c.ri).sort((a, b) => a - b);
  const straight = new Set(idx).size === 5 && (idx[4] - idx[0] === 4 || idx.join() === '0,1,2,3,12');
  const rank =
    straight && flush ? 8 :
    groups[0] === 4 ? 7 :
    groups[0] === 3 && groups[1] === 2 ? 6 :
    flush ? 5 : straight ? 4 :
    groups[0] === 3 ? 3 :
    groups[0] === 2 && groups[1] === 2 ? 2 :
    groups[0] === 2 ? 1 : 0;
  return { hand, rank, name: HANDS[rank] };
}

// Keeps the page working when the visitor's browser translates it (Chrome, Edge, Safari).
// Browser translation wraps text in <font> tags. When React later updates text that was wrapped,
// it can call removeChild or insertBefore on a node that has moved and throw, which freezes the
// quiz, the game and the other moving parts. These two guards make React skip that single
// operation instead of crashing. Known workaround: https://github.com/facebook/react/issues/11538
if (typeof Node === 'function' && Node.prototype) {
  const origRemove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return origRemove.call(this, child) as T;
  };
  const origInsert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return origInsert.call(this, node, ref) as T;
  };
}

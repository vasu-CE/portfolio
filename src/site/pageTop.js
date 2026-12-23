// Distance from the top of the page, ignoring transforms, so it holds steady
// while the smooth scroller is moving things.
export function pageTop(node) {
  let top = 0;
  for (let at = node; at; at = at.offsetParent) top += at.offsetTop;
  return top;
}

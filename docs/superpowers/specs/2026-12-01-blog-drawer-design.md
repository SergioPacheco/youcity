# Blog drawer

Approved flow: clicking the homepage journal icon opens a right-hand panel with article photographs, titles and summaries. Clicking an article navigates to its complete public blog page in the same tab. Closing the panel leaves city playback and radio untouched. The panel uses the existing layer controller, closes with its button, backdrop or Escape, and fills the screen on mobile. Related-city articles come first when the panel opens. Public blog pages remain available directly.

Approach: generate the article cards from the existing published Markdown at build time and insert them into all application pages; reuse the current drawer presentation and focus management. This avoids a separate network request and duplicate article metadata. A separate blog page alone would not meet the approved flow; embedding full articles in the panel is outside scope.

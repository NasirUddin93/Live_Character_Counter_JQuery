$(function () {
  const $textarea = $("#message");
  const $counter  = $("#counter");
  const MAX = 150; // change as you like

  // Initialize
  $textarea.attr("maxlength", MAX); // still clamp via code in case of paste in some browsers
  updateCounter();

  // Learn: .keyup() + .val()
  $textarea.keyup(handleInput); // fires on key presses
  // Also listen to 'input' to catch mouse paste, drag-drop, etc.
  $textarea.on("input", handleInput);

  function handleInput() {
    let text = $textarea.val(); // <-- Learn: .val()
    if (text.length > MAX) {
      text = text.slice(0, MAX);
      $textarea.val(text); // enforce limit even for paste
    }
    updateCounter();
  }

  function updateCounter() {
    const remaining = MAX - $textarea.val().length;
    $counter
      .text(`${remaining} characters remaining`)
      .toggleClass("warn", remaining <= 20 && remaining > 0)
      .toggleClass("maxed", remaining === 0);
  }
});

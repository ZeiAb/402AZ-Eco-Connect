// Change the heading text
document.getElementById('change-text-btn').addEventListener('click', function() {
  document.getElementById('main-heading').textContent = 'You clicked the button!';
});

// Add a new list item
document.getElementById('add-item-btn').addEventListener('click', function() {
  const ul = document.getElementById('my-list');
  const newItem = document.createElement('li');
  newItem.textContent = 'New Item';
  ul.appendChild(newItem);
});

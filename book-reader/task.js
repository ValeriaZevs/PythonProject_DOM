document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.book__control_font-size').forEach(control => {
    control.addEventListener('click', (e) => {
      const btn = e.target.closest('.font-size');
      if (!btn) return;
      e.preventDefault(); 

      control.querySelectorAll('.font-size')
        .forEach(a => a.classList.remove('font-size_active'));
      btn.classList.add('font-size_active');

      const book = control.closest('.book');
      if (!book) return;

      book.classList.remove('book_fs-small', 'book_fs-big');
      const size = btn.dataset.size; 

      if (size === 'small') book.classList.add('book_fs-small');
      if (size === 'big')   book.classList.add('book_fs-big');
    });
  });
});

/**
 * Menyisipkan file HTML ke dalam template.
 * Contoh penggunaan di HTML:
 * <?!= include('navbar'); ?>
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
export default async function run(page, ui) {
  const results = {};
  // Số ảnh hiển thị ban đầu
  results.initialCards = await page.locator('.card').count();

  // Tìm kiếm "Ngọc Anh"
  await page.fill('#search', 'Ngọc Anh');
  await page.waitForTimeout(300);
  results.searchNgocAnh = await page.locator('.card').count();

  // Xoá tìm kiếm
  await page.fill('#search', '');
  await page.waitForTimeout(300);

  // Lọc theo phong cách "Thời trang"
  await page.click('[data-style="Thời trang"]');
  await page.waitForTimeout(300);
  results.filterThoiTrang = await page.locator('.card').count();

  // Quay lại tất cả
  await page.click('[data-style="all"]');
  await page.waitForTimeout(300);

  // Yêu thích ảnh đầu tiên
  await page.locator('.heart').first().click();
  await page.waitForTimeout(200);
  results.favCountAfterHeart = await page.textContent('#fav-count');
  results.toast = await page.textContent('#toast');

  // Bật chế độ chỉ xem yêu thích
  await page.click('#fav-toggle');
  await page.waitForTimeout(300);
  results.favOnlyCards = await page.locator('.card').count();
  await page.click('#fav-toggle');
  await page.waitForTimeout(200);

  // Mở lightbox
  await page.locator('.card').first().click();
  await page.waitForTimeout(500);
  results.lightboxOpen = await page.locator('.lightbox.open').count();
  results.lbName = await page.textContent('#lb-name');
  await page.screenshot({ path: 'd:/phuonganh/qa-lightbox.png' });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // Screenshot toàn trang
  await page.screenshot({ path: 'd:/phuonganh/qa-main.png', fullPage: false });
  return results;
}

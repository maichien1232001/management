/**
 * Định dạng ngày từ YYYY-MM-DD sang DD/MM/YYYY
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  return `${day}/${month}/${year}`;
};

/**
 * Tính toán tỷ lệ phần trăm lấp đầy
 */
export const calculateOccupancy = (registered: number, capacity: number): number => {
  if (capacity <= 0) return 0;
  const rate = (registered / capacity) * 100;
  return Math.min(Math.round(rate * 10) / 10, 100); // Làm tròn 1 chữ số thập phân, tối đa 100
};

/**
 * Định dạng số tiền hoặc số lượng
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('vi-VN').format(num);
};

/**
 * Kiểm tra định dạng email hợp lệ
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

/**
 * Kiểm tra số điện thoại Việt Nam hợp lệ (10 chữ số, bắt đầu bằng 03, 05, 07, 08, 09)
 */
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(03|05|07|08|09)\d{8}$/;
  return phoneRegex.test(phone);
};

/**
 * Kiểm tra độ tuổi tối thiểu của học viên (>= 15 tuổi)
 * dob: Định dạng YYYY-MM-DD
 */
export const validateAge = (dob: string, minAge: number = 15): { isValid: boolean; error?: string } => {
  if (!dob) {
    return { isValid: false, error: 'Ngày sinh không được để trống' };
  }
  
  const birthDate = new Date(dob);
  if (isNaN(birthDate.getTime())) {
    return { isValid: false, error: 'Ngày sinh không hợp lệ' };
  }
  
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  if (age < minAge) {
    return { isValid: false, error: `Học viên phải từ ${minAge} tuổi trở lên (Tuổi hiện tại: ${age})` };
  }
  
  return { isValid: true };
};

/**
 * Kiểm tra tên hợp lệ (chỉ chứa chữ cái, khoảng trắng, không chứa số/ký tự đặc biệt)
 */
export const validateName = (name: string): boolean => {
  if (!name || name.trim().length === 0) return false;
  // Hỗ trợ tiếng Việt có dấu
  const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂÂÊÔƠƯưăâêôơưẠ-ỹ\s]+$/;
  return nameRegex.test(name.trim());
};

/**
 * Kiểm tra mã khóa học hợp lệ (Chữ hoa, số, gạch ngang, từ 3-15 ký tự)
 */
export const validateCourseCode = (code: string): boolean => {
  if (!code || code.trim().length === 0) return false;
  const codeRegex = /^[A-Z0-9-]{3,15}$/;
  return codeRegex.test(code.trim());
};

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Tách biệt toàn bộ mã thư viện (node_modules) ra khỏi mã ứng dụng
        // Giúp trình duyệt cache các thư viện bên thứ 3 hiệu quả và giảm kích thước tệp tải trang đầu tiên
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    },
    // Nâng giới hạn cảnh báo kích thước chunk lên 1300 kB cho gói vendor chứa toàn bộ thư viện
    chunkSizeWarningLimit: 1300,
  }
})

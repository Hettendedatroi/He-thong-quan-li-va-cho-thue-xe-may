import { Injectable } from '@angular/core';

/**
 * Bug manifest cố ý của đồ án môn học (QA/testing).
 *
 * 13 lỗi cài sẵn được BẬT VĨNH VIỄN cho mọi tài khoản đúng vai trò, theo
 * thiết kế, để tester tái hiện trên bản triển khai. KHÔNG còn phụ thuộc cờ
 * môi trường, API cấu hình hay tài khoản demo/isDemoAccount — không ai có thể
 * tắt nhầm. Giữ nguyên chữ ký public (load/isBugEnabled) cho tương thích.
 */
@Injectable({ providedIn: 'root' })
export class QaBugSeedService {
  // Giữ chữ ký để các lời gọi hiện có tiếp tục biên dịch; không còn tác dụng.
  load(_isDemoAccount: boolean): void {
    // No-op: các lỗi cài sẵn luôn bật, không cần nạp cấu hình.
  }

  isBugEnabled(_bugId: string): boolean {
    return true;
  }
}

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { AuthFrame } from '../portal/AuthFrame';
import { usePortal } from '../portal/store';
import { Button, styles as kit } from '../ui/kit';

const SLIDES = [
  ['Biết rõ quyền của bạn', 'Đối chiếu hợp đồng, giờ làm và phiếu lương với quy tắc đã duyệt.'],
  ['Giữ bằng chứng', 'Mỗi mục được niêm phong bằng mã băm. Sửa đổi chỉ thêm bản mới.'],
  ['Bạn quyết định chia sẻ gì', 'Chọn từng mục, đặt hạn và thu hồi bất cứ lúc nào.'],
  ['Thông tin, không phải tư vấn', 'Thiếu dữ liệu thì ghi rõ là chưa đủ, không coi là 0.'],
] as const;

export default function Onboarding() {
  const { ctx } = usePortal();
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [title, text] = SLIDES[page]!;
  const finish = (path: '/dang-nhap' | '/dang-ky') => {
    ctx.db.update('settings', 'settings', { onboarded: true });
    router.replace(path);
  };
  return (
    <AuthFrame title={title} hint={text}>
      <View
        style={[kit.row, { justifyContent: 'center' }]}
        accessibilityLabel={`Trang ${page + 1}/${SLIDES.length}`}
      >
        {SLIDES.map(([name], i) => (
          <View
            key={name}
            style={{
              width: i === page ? 22 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === page ? '#2B3656' : '#C9D2E6',
            }}
          />
        ))}
      </View>
      {page < SLIDES.length - 1 ? (
        <>
          <Button label="Tiếp theo" onPress={() => setPage(page + 1)} />
          <Button kind="plain" label="Bỏ qua" onPress={() => finish('/dang-nhap')} />
        </>
      ) : (
        <>
          <Button label="Tạo tài khoản" onPress={() => finish('/dang-ky')} />
          <Button kind="plain" label="Tôi đã có tài khoản" onPress={() => finish('/dang-nhap')} />
          <Text style={kit.muted}>Dữ liệu mặc định ở lại trên máy bạn.</Text>
        </>
      )}
      {page > 0 && <Button kind="plain" label="Quay lại" onPress={() => setPage(page - 1)} />}
    </AuthFrame>
  );
}

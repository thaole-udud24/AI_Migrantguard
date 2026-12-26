// The profile picture, and the account menu's entries for changing it.
import type { useAvatar } from './useAvatar';

type Picture = ReturnType<typeof useAvatar>;

export function AvatarImage({ picture, initials }: { picture: Picture; initials?: string }) {
  return picture.url ? (
    // eslint-disable-next-line @next/next/no-img-element -- Cloudinary already sizes it.
    <img src={picture.url} alt="" className="size-[38px] shrink-0 rounded-full object-cover" />
  ) : (
    <span className="grid place-items-center size-[38px] shrink-0 rounded-full bg-gradient-to-br from-[#5B84BF] to-[#C98BA6] text-white text-xs font-bold">
      {initials}
    </span>
  );
}

export function AvatarMenu({ picture, onDone }: { picture: Picture; onDone: () => void }) {
  return (
    <>
      {picture.enabled && (
        <label className="block cursor-pointer rounded-xl px-3 py-2 hover:bg-[#F3F6FC] focus-within:bg-[#F3F6FC]">
          Đổi ảnh đại diện
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              onDone();
              if (file) void picture.upload(file);
            }}
          />
        </label>
      )}
      {picture.enabled && picture.url && (
        <button
          type="button"
          onClick={() => {
            onDone();
            void picture.remove();
          }}
          className="block w-full text-left rounded-xl px-3 py-2 hover:bg-[#F3F6FC]"
        >
          Xóa ảnh đại diện
        </button>
      )}
    </>
  );
}

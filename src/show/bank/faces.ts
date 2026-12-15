// Cut-out trash-TV faces for the studio wall (public/trash/N.webp).
// 1-15 come from the host's own pictures, the rest from YouTube frames of cult moments.
export const FACE_COUNT = 223;

export const faceId = (n: number) => `face-${n}`;
export const faceUrl = (n: number) => `${import.meta.env.BASE_URL}trash/${n}.webp`;

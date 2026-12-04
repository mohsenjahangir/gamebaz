import noImage from "@/assets/images/image-placeholder.jpg";

const getCroppedImageUrl = (url: string) => url || noImage;
export default getCroppedImageUrl;

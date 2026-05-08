import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const SkeletonCard = () => {
  return (
    <div className="rounded-3xl p-8 bg-white/15">
      <Skeleton height={50} />
      <Skeleton height={100} className="mt-4" />
    </div>
  );
};

export default SkeletonCard;
import Skeleton from "@/components/local/SkeletonCard";
import React from "react";

const loading = () => {
  return (
    <div className="grid grid-cols-4 gap-4">
      {[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map(() => {
        return <Skeleton/>;
      })}
    </div>
  );
};

export default loading;

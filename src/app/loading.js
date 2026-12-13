"use client"
import { Skeleton } from "@heroui/react";

export default function Loading(){
  return (
    <div role="status" aria-label="Loading page" className="min-h-screen bg-black">
      <div className="flex h-screen items-center justify-center gap-20 px-6 sm:justify-around">
        <div className="flex w-72 flex-col gap-5 sm:w-[28rem]">
          <Skeleton className="h-20 w-full rounded-xl sm:h-28"/>
          <Skeleton className="h-20 w-2/3 self-end rounded-xl sm:h-28"/>
          <Skeleton className="mt-6 h-10 w-10 self-center rounded-full"/>
        </div>
        <Skeleton className="hidden h-72 w-72 rounded-3xl md:block"/>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BlogEditor } from "@/components/blog/blog-editor";

export default function NewBlogPostPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  React.useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login?next=%2Fblog%2Fnew");
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-slate-400 gap-2 text-xs font-semibold">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading editor...</span>
      </div>
    );
  }

  return <BlogEditor mode="create" />;
}

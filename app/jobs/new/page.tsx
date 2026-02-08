"use client";

import { useRouter } from "next/navigation";
import { useHiring } from "@/lib/hiring-store";
import { JobForm } from "@/components/job-form";

export default function NewJobPage() {
  const router = useRouter();
  const { addJob } = useHiring();

  return (
    <div className="max-w-2xl mx-auto">
      <JobForm
        onSubmit={(data) => {
          const job = {
            id: `job-${Date.now()}`,
            ...data,
            status: "open" as const,
            createdAt: new Date().toISOString(),
          };
          addJob(job);
          router.push(`/jobs/${job.id}`);
        }}
      />
    </div>
  );
}

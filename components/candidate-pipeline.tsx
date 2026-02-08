"use client";

import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useHiring } from "@/lib/hiring-store";
import type { Candidate, CandidateStage } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

const STAGES: { id: CandidateStage; label: string; color: string }[] = [
  { id: "applied", label: "Applied", color: "bg-slate-100 dark:bg-slate-800" },
  { id: "screening", label: "Screening", color: "bg-blue-50 dark:bg-blue-900/20" },
  { id: "interview", label: "Interview", color: "bg-purple-50 dark:bg-purple-900/20" },
  { id: "offer", label: "Offer", color: "bg-yellow-50 dark:bg-yellow-900/20" },
  { id: "hired", label: "Hired", color: "bg-green-50 dark:bg-green-900/20" },
  { id: "rejected", label: "Rejected", color: "bg-red-50 dark:bg-red-900/20" },
];

function scoreColor(score: number) {
  if (score > 80) return "text-green-600 dark:text-green-400";
  if (score >= 50) return "text-yellow-600 dark:text-yellow-400";
  return "text-red-600 dark:text-red-400";
}

export function CandidatePipeline({ jobId }: { jobId: string }) {
  const { candidates, updateCandidate } = useHiring();
  const jobCandidates = candidates.filter((c) => c.jobId === jobId);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const candidateId = result.draggableId;
    const newStage = result.destination.droppableId as CandidateStage;

    updateCandidate(candidateId, { stage: newStage });
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {STAGES.map((stage) => {
          const stageCandidates = jobCandidates.filter((c) => c.stage === stage.id);
          return (
            <div key={stage.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {stage.label}
                </h3>
                <Badge variant="secondary" className="text-xs h-5 px-1.5">
                  {stageCandidates.length}
                </Badge>
              </div>
              <Droppable droppableId={stage.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={cn(
                      "min-h-[120px] rounded-lg p-2 space-y-2 transition-colors",
                      stage.color,
                      snapshot.isDraggingOver && "ring-2 ring-primary/30"
                    )}
                  >
                    {stageCandidates.map((candidate, index) => (
                      <Draggable
                        key={candidate.id}
                        draggableId={candidate.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <Link href={`/candidates/${candidate.id}`}>
                              <Card
                                className={cn(
                                  "cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow",
                                  snapshot.isDragging && "shadow-lg rotate-2"
                                )}
                              >
                                <CardContent className="p-2.5">
                                  <p className="text-xs font-medium truncate">
                                    {candidate.name}
                                  </p>
                                  <p className={cn("text-xs font-semibold", scoreColor(candidate.matchScore))}>
                                    {candidate.matchScore}%
                                  </p>
                                </CardContent>
                              </Card>
                            </Link>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}

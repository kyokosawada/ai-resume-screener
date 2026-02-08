"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";

interface JobFormData {
  title: string;
  department: string;
  description: string;
  requirements: string[];
  niceToHaves: string[];
}

interface JobFormProps {
  onSubmit: (data: JobFormData) => void;
  isSubmitting?: boolean;
}

export function JobForm({ onSubmit, isSubmitting }: JobFormProps) {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState<string[]>([]);
  const [niceToHaves, setNiceToHaves] = useState<string[]>([]);
  const [reqInput, setReqInput] = useState("");
  const [niceInput, setNiceInput] = useState("");

  const addTag = (
    value: string,
    list: string[],
    setter: (v: string[]) => void,
    inputSetter: (v: string) => void
  ) => {
    const trimmed = value.trim();
    if (trimmed && !list.includes(trimmed)) {
      setter([...list, trimmed]);
    }
    inputSetter("");
  };

  const removeTag = (tag: string, list: string[], setter: (v: string[]) => void) => {
    setter(list.filter((t) => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, department, description, requirements, niceToHaves });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>Create Job Posting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Job Title</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Department</label>
              <Input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Engineering"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Job Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the role, responsibilities, and what makes it exciting..."
              rows={5}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Requirements</label>
            <div className="flex gap-2">
              <Input
                value={reqInput}
                onChange={(e) => setReqInput(e.target.value)}
                placeholder="Type a skill and press Enter"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag(reqInput, requirements, setRequirements, setReqInput);
                  }
                }}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => addTag(reqInput, requirements, setRequirements, setReqInput)}
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-1">
              {requirements.map((req) => (
                <Badge key={req} variant="default" className="gap-1">
                  {req}
                  <button
                    type="button"
                    onClick={() => removeTag(req, requirements, setRequirements)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Nice-to-Haves</label>
            <div className="flex gap-2">
              <Input
                value={niceInput}
                onChange={(e) => setNiceInput(e.target.value)}
                placeholder="Type a skill and press Enter"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag(niceInput, niceToHaves, setNiceToHaves, setNiceInput);
                  }
                }}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => addTag(niceInput, niceToHaves, setNiceToHaves, setNiceInput)}
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-1">
              {niceToHaves.map((nice) => (
                <Badge key={nice} variant="secondary" className="gap-1">
                  {nice}
                  <button
                    type="button"
                    onClick={() => removeTag(nice, niceToHaves, setNiceToHaves)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Job"}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}

"use client";

/**
 * StudentSelector component
 * Allows students to enter their name or select from existing students.
 * Shows "View Profile" option to see game history.
 */

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface StudentSelectorProps {
  onStudentSelected: (name: string) => void;
  titleText: string;
  placeholderText: string;
  continueText: string;
  recentStudentsText: string;
}

export default function StudentSelector({
  onStudentSelected,
  titleText,
  placeholderText,
  continueText,
  recentStudentsText,
}: StudentSelectorProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [existingStudents, setExistingStudents] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch existing students on mount
  useEffect(() => {
    fetch("/api/students")
      .then((res) => res.json())
      .then((data) => {
        setExistingStudents(data.students || []);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  const handleSubmit = async (studentName: string) => {
    if (!studentName.trim()) return;

    try {
      await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: studentName.trim() }),
      });

      onStudentSelected(studentName.trim());
    } catch (error) {
      console.error("Error creating student:", error);
      onStudentSelected(studentName.trim());
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(name);
  };

  const handleViewProfile = (studentName: string) => {
    router.push(`/profile/${encodeURIComponent(studentName)}`);
  };

  return (
    <div className="w-full max-w-md mx-auto animate-scale-in">
      {/* Card container */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-3xl text-white">&#128100;</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="font-display text-2xl font-bold text-purple-700 text-center mb-6">
          {titleText}
        </h2>

        {/* Name input form */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={placeholderText}
            className="w-full px-5 py-4 text-lg border-2 border-purple-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors font-medium text-gray-700 placeholder:text-gray-400"
            autoFocus
          />

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-4 font-display text-xl font-bold text-white bg-gradient-to-r from-purple-500 to-purple-600 rounded-full shadow-lg shadow-purple-300/50 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {continueText}
          </button>
        </form>

        {/* Existing students */}
        {!isLoading && existingStudents.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-3 text-center">
              {recentStudentsText}
            </p>
            <div className="space-y-2">
              {existingStudents.slice(0, 6).map((student) => (
                <div
                  key={student}
                  className="flex items-center gap-2 p-2 bg-purple-50 rounded-xl"
                >
                  {/* Student name button - starts game */}
                  <button
                    onClick={() => handleSubmit(student)}
                    className="flex-1 px-4 py-2 text-left text-purple-700 font-medium hover:bg-purple-100 rounded-lg transition-colors"
                  >
                    &#128100; {student}
                  </button>

                  {/* View profile button */}
                  <button
                    onClick={() => handleViewProfile(student)}
                    className="px-3 py-2 text-sm text-purple-600 bg-white rounded-lg shadow-sm hover:shadow-md hover:scale-105 transition-all"
                    title="View Profile"
                  >
                    &#128202;
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// components/Editable.tsx
"use client";

import { useRef, useState } from "react";
import { useIsAdmin, useSaveText, useText } from "@/hooks/use-texts";
import { TextKey } from "@/lib/text-defaults";

type Props = {
  k: TextKey;
  as?: React.ElementType;
  className?: string;
  multiline?: boolean;
};

export default function Editable({ k, as: Tag = "span", className = "", multiline }: Props) {
  const value = useText(k);
  const isAdmin = useIsAdmin();
  const save = useSaveText();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const lastTap = useRef(0);

  const commit = () => {
    setEditing(false);
    const v = draft.trim();
    if (v && v !== value) save.mutate({ key: k, value: v });
  };

  if (isAdmin && editing) {
    const common = {
      autoFocus: true,
      value: draft,
      onChange: (e: React.ChangeEvent<any>) => setDraft(e.target.value),
      onBlur: commit,
      onClick: (e: React.MouseEvent) => e.stopPropagation(),
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Escape") setEditing(false);
        if (e.key === "Enter" && !(multiline && e.shiftKey)) {
          e.preventDefault();
          commit();
        }
      },
      // 16px minimum stops iOS from zooming the page when the input focuses
      style: { fontSize: "max(16px, 1em)" },
      className: `${className} w-full rounded bg-transparent outline outline-2 outline-acc`,
    };
    return multiline ? <textarea rows={2} {...common} /> : <input {...common} />;
  }

  return (
    <Tag
      className={`${className} ${
        isAdmin ? "touch-manipulation cursor-text hover:outline hover:outline-dashed hover:outline-acc/60" : ""
      }`}
      onClick={
        isAdmin
          ? (e: React.MouseEvent) => {
              e.preventDefault(); // stops tel: links from dialing while in edit mode
              e.stopPropagation();
              const now = Date.now();
              if (now - lastTap.current < 350) {
                lastTap.current = 0;
                setDraft(value);
                setEditing(true);
              } else {
                lastTap.current = now;
              }
            }
          : undefined
      }
    >
      {value}
    </Tag>
  );
}
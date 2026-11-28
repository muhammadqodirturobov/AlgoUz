"use client";

import React, { useEffect, useMemo, useRef } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import { StateEffect, StateField } from "@codemirror/state";
import { Decoration, type DecorationSet, EditorView } from "@codemirror/view";

const setHighlightedLineEffect = StateEffect.define<{
  line: number | null;
  isError: boolean;
}>();

const activeLineDeco = Decoration.line({
  attributes: {
    class: "cm-algouz-active-line",
  },
});

const errorLineDeco = Decoration.line({
  attributes: {
    class: "cm-algouz-error-line",
  },
});

const highlightField = StateField.define<DecorationSet>({
  create() {
    return Decoration.none;
  },
  update(decorations, tr) {
    for (const effect of tr.effects) {
      if (effect.is(setHighlightedLineEffect)) {
        const { line, isError } = effect.value;
        if (line === null || line < 1 || line > tr.state.doc.lines) {
          return Decoration.none;
        }
        const lineObj = tr.state.doc.line(line);
        const deco = isError ? errorLineDeco : activeLineDeco;
        return Decoration.set([deco.range(lineObj.from)]);
      }
    }
    return decorations.map(tr.changes);
  },
  provide: (f) => EditorView.decorations.from(f),
});

const editorTheme = EditorView.theme({
  "&": {
    backgroundColor: "#09090b",
    fontSize: "13px",
  },
  ".cm-gutters": {
    backgroundColor: "#09090b",
    color: "#52525b",
    borderRight: "1px solid #27272a",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "#18181b",
  },
  ".cm-algouz-active-line": {
    backgroundColor: "rgba(79, 70, 229, 0.25)",
    borderLeft: "2px solid #818cf8",
  },
  ".cm-algouz-error-line": {
    backgroundColor: "rgba(225, 29, 72, 0.22)",
    borderLeft: "2px solid #fb7185",
  },
});

interface PythonEditorProps {
  code: string;
  onChange: (value: string) => void;
  activeLine: number | null;
  isErrorLine?: boolean;
  readOnly?: boolean;
}

export default function PythonEditor({
  code,
  onChange,
  activeLine,
  isErrorLine = false,
  readOnly = false,
}: PythonEditorProps) {
  const viewRef = useRef<EditorView | null>(null);

  const extensions = useMemo(
    () => [python(), highlightField, editorTheme],
    []
  );

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const clampedLine =
      activeLine !== null &&
      activeLine >= 1 &&
      activeLine <= view.state.doc.lines
        ? activeLine
        : null;

    view.dispatch({
      effects: setHighlightedLineEffect.of({
        line: clampedLine,
        isError: isErrorLine,
      }),
    });
  }, [activeLine, isErrorLine, code]);

  return (
    <div className="w-full overflow-hidden rounded-b-2xl bg-zinc-950">
      <CodeMirror
        value={code}
        height="340px"
        theme={oneDark}
        extensions={extensions}
        editable={!readOnly}
        onChange={onChange}
        onCreateEditor={(view) => {
          viewRef.current = view;
          if (activeLine !== null && activeLine >= 1 && activeLine <= view.state.doc.lines) {
            view.dispatch({
              effects: setHighlightedLineEffect.of({
                line: activeLine,
                isError: isErrorLine,
              }),
            });
          }
        }}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightActiveLine: false,
          foldGutter: false,
          autocompletion: true,
          indentOnInput: true,
        }}
      />
    </div>
  );
}

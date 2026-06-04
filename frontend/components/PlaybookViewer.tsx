"use client";

import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import {
  Document,
  Packer,
  Paragraph,
  HeadingLevel,
} from "docx";

interface Props {
  playbook: any;
}

export default function PlaybookViewer({
  playbook,
}: Props) {
  const copySection = async (
    title: string,
    value: any
  ) => {
    await navigator.clipboard.writeText(
      JSON.stringify(value, null, 2)
    );

    alert(`${title} copied`);
  };

  const formatValue = (
    value: any
  ): string => {
    if (typeof value === "string") {
      return value;
    }

    if (Array.isArray(value)) {
      return value
        .map((item, index) => {
          if (
            typeof item === "object"
          ) {
            return `
${index + 1}.
${Object.entries(item)
  .map(
    ([k, v]) =>
      `${k}: ${
        typeof v === "object"
          ? JSON.stringify(
              v,
              null,
              2
            )
          : v
      }`
  )
  .join("\n")}
`;
          }

          return `• ${item}`;
        })
        .join("\n\n");
    }

    if (
      typeof value === "object"
    ) {
      return Object.entries(
        value
      )
        .map(
          ([k, v]) =>
            `${k}: ${
              typeof v === "object"
                ? JSON.stringify(
                    v,
                    null,
                    2
                  )
                : v
            }`
        )
        .join("\n");
    }

    return String(value);
  };

  const exportPDF = () => {
    const doc = new jsPDF();

    let y = 20;

    const pageHeight =
      doc.internal.pageSize.height;

    const addPageIfNeeded = (
      required = 10
    ) => {
      if (
        y + required >
        pageHeight - 15
      ) {
        doc.addPage();
        y = 20;
      }
    };

    const addParagraph = (
      text: string,
      fontSize = 11
    ) => {
      doc.setFontSize(
        fontSize
      );

      const lines =
        doc.splitTextToSize(
          text,
          180
        );

      lines.forEach(
        (line: string) => {
          addPageIfNeeded(8);

          doc.text(
            line,
            15,
            y
          );

          y += 6;
        }
      );

      y += 4;
    };

    // Cover Page

    doc.setFontSize(24);

    doc.text(
      "AI Operations Playbook",
      15,
      y
    );

    y += 15;

    doc.setFontSize(12);

    doc.text(
      `Generated on ${new Date().toLocaleString()}`,
      15,
      y
    );

    y += 20;

    Object.entries(playbook).forEach(
      ([key, value]) => {
        addPageIfNeeded(
          20
        );

        doc.setFontSize(16);

        doc.text(
          key
            .replace(
              /([A-Z])/g,
              " $1"
            )
            .toUpperCase(),
          15,
          y
        );

        y += 10;

        addParagraph(
          formatValue(value)
        );

        y += 5;
      }
    );

    doc.save(
      "playbook.pdf"
    );
  };

  const exportDOCX =
    async () => {
      const children: any[] =
        [];

      children.push(
        new Paragraph({
          text: "AI Operations Playbook",
          heading:
            HeadingLevel.TITLE,
        })
      );

      children.push(
        new Paragraph({
          text: `Generated on ${new Date().toLocaleString()}`,
        })
      );

      for (const [
        key,
        value,
      ] of Object.entries(
        playbook
      )) {
        children.push(
          new Paragraph({
            text: key
              .replace(
                /([A-Z])/g,
                " $1"
              )
              .toUpperCase(),
            heading:
              HeadingLevel.HEADING_1,
          })
        );

        children.push(
          new Paragraph({
            text: formatValue(
              value
            ),
          })
        );
      }

      const doc =
        new Document({
          sections: [
            {
              children,
            },
          ],
        });

      const blob =
        await Packer.toBlob(
          doc
        );

      saveAs(
        blob,
        "playbook.docx"
      );
    };

  return (
    <div className="mt-10">
      <div className="flex gap-4 mb-6">
        <button
          onClick={exportPDF}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Export PDF
        </button>

        <button
          onClick={exportDOCX}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Export DOCX
        </button>
      </div>

      {Object.entries(
        playbook
      ).map(
        ([key, value]) => (
          <details
            key={key}
            className="bg-white border rounded-xl mb-4 shadow"
          >
            <summary className="cursor-pointer p-4 font-semibold text-lg">
              {key}
            </summary>

            <div className="p-4 border-t">
              <button
                onClick={() =>
                  copySection(
                    key,
                    value
                  )
                }
                className="mb-3 bg-gray-800 text-white px-3 py-1 rounded"
              >
                Copy
              </button>

              <textarea
                className="w-full border rounded p-3 font-mono text-sm"
                rows={15}
                defaultValue={formatValue(
                  value
                )}
              />
            </div>
          </details>
        )
      )}
    </div>
  );
}
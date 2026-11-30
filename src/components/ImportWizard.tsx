import { Fragment, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { produce } from "immer";
import { X } from "@phosphor-icons/react";
import { Participant } from "../types";
import {
  ColumnMapping,
  ParticipantField,
  PARTICIPANT_FIELDS,
  RawSheet,
  guessColumnMapping,
  parseSpreadsheetFile,
  parseSpreadsheetRows,
} from "../utils/spreadsheetImport";

interface ImportWizardProps {
  file: File;
  existingParticipants: Record<string, Participant>;
  onImport: (participants: Record<string, Participant>) => void;
  onCancel: () => void;
}

const FIELD_LABEL_KEYS: Record<ParticipantField, string> = {
  name: "import.fieldName",
  address: "import.fieldAddress",
  phone: "import.fieldPhone",
  hint: "import.fieldHint",
  notes: "import.fieldNotes",
  wishlistUrl: "import.fieldWishlistUrl",
  groupId: "import.fieldGroupId",
};

const MAX_PREVIEW_ROWS = 50;
const LARGE_IMPORT_THRESHOLD = 200;

export function ImportWizard({ file, existingParticipants, onImport, onCancel }: ImportWizardProps) {
  const { t } = useTranslation();
  const [sheet, setSheet] = useState<RawSheet | null>(null);
  const [mapping, setMapping] = useState<ColumnMapping>({});
  const [loadError, setLoadError] = useState<string | null>(null);
  const [previewLimit, setPreviewLimit] = useState(MAX_PREVIEW_ROWS);

  useEffect(() => {
    let cancelled = false;

    parseSpreadsheetFile(file)
      .then(result => {
        if (cancelled) return;
        if (result.headers.length === 0) {
          setLoadError(t("import.errorEmptyFile"));
          return;
        }
        setSheet(result);
        setMapping(guessColumnMapping(result.headers));
      })
      .catch(() => {
        if (!cancelled) setLoadError(t("import.errorReadingFile"));
      });

    return () => { cancelled = true; };
  }, [file, t]);

  const existingNames = useMemo(
    () => Object.values(existingParticipants).map(p => p.name),
    [existingParticipants]
  );

  const parsed = useMemo(
    () => (sheet ? parseSpreadsheetRows(sheet.rows, mapping, existingNames) : null),
    [sheet, mapping, existingNames]
  );

  const setColumnField = (header: string, field: ParticipantField | null) => {
    setMapping(prev => produce(prev, draft => {
      const previousHeader = field ? Object.keys(draft).find(key => draft[key] === field) : undefined;
      if (previousHeader !== undefined) draft[previousHeader] = null;
      draft[header] = field;
    }));
    setPreviewLimit(MAX_PREVIEW_ROWS);
  };

  const handleConfirm = () => {
    if (!parsed) return;

    const newParticipants = produce(existingParticipants, draft => {
      for (const row of parsed.rows) {
        if (row.errorKeys.length > 0 || !row.values.name) continue;

        const id = crypto.randomUUID();
        draft[id] = {
          id,
          name: row.values.name,
          rules: [],
          address: row.values.address,
          phone: row.values.phone,
          hint: row.values.hint,
          notes: row.values.notes,
          wishlistUrl: row.values.wishlistUrl,
          groupId: row.values.groupId,
        };
      }
    });

    onImport(newParticipants);
  };

  const hasNameColumn = Object.values(mapping).includes("name");
  const errorRows = parsed?.rows.filter(row => row.errorKeys.length > 0) ?? [];
  const warningRows = parsed?.rows.filter(row => !row.errorKeys.length && row.warningKeys.length > 0) ?? [];
  const readyRows = parsed?.rows.filter(row => !row.errorKeys.length && !row.warningKeys.length) ?? [];
  const reviewRows = [...errorRows, ...warningRows, ...readyRows];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="import-title" className="bg-white rounded-lg p-6 max-w-3xl w-full max-h-full overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 id="import-title" className="text-xl font-bold">{t("import.title")}</h2>
          <button onClick={onCancel} className="p-1 text-gray-400 hover:text-gray-700" aria-label={t("rules.cancel")}>
            <X size={20} weight="bold" />
          </button>
        </div>

        {loadError && (
          <div className="p-3 bg-red-100 text-red-700 rounded text-sm">{loadError}</div>
        )}

        {!loadError && !sheet && (
          <p className="text-gray-500 text-sm">{t("import.loading")}</p>
        )}

        {sheet && parsed && (
          <>
            {!hasNameColumn && (
              <p className="mb-3 text-sm text-red-700" role="status">{t("import.selectNameColumn")}</p>
            )}
            <details className="mb-4 rounded border p-3" open={!hasNameColumn}>
              <summary className="cursor-pointer text-sm font-medium text-gray-700">{t("import.mappingTitle")}</summary>
              <div className="mt-3 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-2 items-center">
                {sheet.headers.map((header, index) => (
                  <Fragment key={`${index}-${header}`}>
                    <span className="text-sm text-gray-800 truncate" title={header}>
                      {header || t("import.blankHeader")}
                    </span>
                    <select
                      value={mapping[header] ?? ""}
                      onChange={e => setColumnField(header, (e.target.value || null) as ParticipantField | null)}
                      className="p-1.5 border rounded text-sm"
                      aria-label={header || t("import.blankHeader")}
                    >
                      <option value="">{t("import.fieldIgnore")}</option>
                      {PARTICIPANT_FIELDS.map(field => (
                        <option key={field} value={field}>{t(FIELD_LABEL_KEYS[field] as any)}</option>
                      ))}
                    </select>
                  </Fragment>
                ))}
              </div>
            </details>

            {parsed.rows.length > LARGE_IMPORT_THRESHOLD && (
              <div className="mb-4 p-2 bg-yellow-50 text-yellow-800 text-xs rounded">
                {t("import.largeFileWarning", { count: parsed.rows.length })}
              </div>
            )}

            {hasNameColumn && (
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">{t("import.previewTitle")}</h3>
                <p className="text-sm text-gray-600 mb-3" aria-live="polite">
                  {t("import.summary", {
                    valid: parsed.validCount,
                    errors: errorRows.length,
                    blank: parsed.skippedBlankCount,
                  })}
                </p>
                {reviewRows.length > 0 && (
                  <div className="border rounded overflow-x-auto max-h-64 overflow-y-auto">
                    <table className="w-full text-sm">
                      <tbody>
                        {reviewRows.slice(0, previewLimit).map(row => (
                          <tr key={row.rowNumber} className="border-b last:border-b-0">
                            <td className="p-2 text-gray-400 w-16 align-top">{t("import.rowNumber", { number: row.rowNumber })}</td>
                            <td className="p-2 align-top">
                              {row.values.name ?? <span className="text-gray-400 italic">{t("import.blankHeader")}</span>}
                              {row.values.address && <span className="text-gray-500"> · {row.values.address}</span>}
                              {row.values.phone && <span className="text-gray-500"> · {row.values.phone}</span>}
                              {row.values.groupId && (
                                <p className="text-xs text-gray-600">{t("import.previewGroup", { group: row.values.groupId })}</p>
                              )}
                              {row.errorKeys.map(key => <p key={key} className="text-xs text-red-700">{t(key as any)}</p>)}
                              {row.warningKeys.map(key => <p key={key} className="text-xs text-amber-800">{t(key as any)}</p>)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {reviewRows.length > previewLimit && (
                  <button type="button" onClick={() => setPreviewLimit(limit => limit + MAX_PREVIEW_ROWS)} className="mt-2 text-sm text-indigo-700 underline">
                    {t("import.morePreviewRows", { count: Math.min(MAX_PREVIEW_ROWS, reviewRows.length - previewLimit) })}
                  </button>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button onClick={onCancel} className="px-4 py-2 text-gray-600 hover:text-gray-800">
                {t("rules.cancel")}
              </button>
              <button
                onClick={handleConfirm}
                disabled={!hasNameColumn || parsed.validCount === 0}
                className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {t("import.confirmButton", { count: parsed.validCount })}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

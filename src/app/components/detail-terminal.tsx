import { menuHeader } from "../content";

type DetailTerminalProps = {
  title: string;
  view: "nano" | "bootlog";
  nanoTitle?: string;
  nanoLines?: readonly string[];
  bootLines?: readonly string[];
  embedded?: boolean;
};

export function DetailTerminal({
  title,
  view,
  nanoTitle,
  nanoLines,
  bootLines,
  embedded = false,
}: DetailTerminalProps) {
  const content = (
    <section className="nano-shell">
      {view === "bootlog" ? (
        <div className="bootlog-window">
          <div className="bootlog-screen">
            {(bootLines ?? []).map((line, index) => (
              <p key={`${title}-boot-${index}`}>{line}</p>
            ))}
          </div>
        </div>
      ) : (
        <div className="nano-window">
          <div className="nano-topbar">
            <span>GNU nano 6.2</span>
            <span>{nanoTitle}</span>
          </div>

          <div className="nano-editor">
            <p className="nano-comment"># {title} section</p>
            <p className="nano-comment"># Press ESC to return to the previous menu</p>

            <div className="nano-lines">
              {(nanoLines ?? []).map((line, index) => (
                <p key={`${title}-nano-${index}`}>{line}</p>
              ))}
            </div>
          </div>

          <div className="nano-footer">
            <span>^G Help</span>
            <span>^O Write Out</span>
            <span>^W Where Is</span>
            <span>^K Cut</span>
            <span>^T Execute</span>
            <span>^C Location</span>
            <span>^X Exit</span>
            <span>^R Read File</span>
          </div>
        </div>
      )}
    </section>
  );

  if (embedded) {
    return content;
  }

  return (
    <main className="grub-page detail-page">
      <div className="grub-screen">
        <p className="grub-title">{menuHeader}</p>
        {content}
      </div>
    </main>
  );
}

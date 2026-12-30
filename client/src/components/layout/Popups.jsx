export default function Popups() {
  return (
<>
<dialog id="blueprintDialog" className="bpdialog"></dialog>
<dialog id="coreQDialog" className="bpdialog coreqdialog"></dialog>
<dialog id="dsaBhaiDialog" className="bpdialog bhaidialog"></dialog>
<dialog id="roleRoadmapDialog" className="bpdialog roledialog"></dialog>
<div className="toast" id="toast" role="status" aria-live="polite"></div>
</>
  );
}

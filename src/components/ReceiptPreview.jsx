import React from 'react';

function formatUGX(x){
  try {
    return new Intl.NumberFormat('en-UG',{style:'currency',currency:'UGX',maximumFractionDigits:0}).format(x);
  } catch(e) { return 'UGX ' + x; }
}

function generateReceiptHTML(r){
  const items = (r.items || []).map(it=>`<tr><td>${it.name}</td><td>${it.description}</td><td style="text-align:right">${formatUGX(it.amount)}</td></tr>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"/><title>Receipt</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Roboto&display=swap" rel="stylesheet">
  <style>body{font-family:Arial;padding:10px;color:#111}.receipt{width:80mm;border:2px solid #111;padding:10px}.controls{display:flex;gap:8px;margin-bottom:8px}button{padding:6px 10px;border-radius:6px;border:none;cursor:pointer}.btn-print{background:#111;color:#fff}.btn-close{background:#ffcb74}</style>
  </head><body><div class="controls"><button class="btn-print" onclick="window.print()">Print</button><button class="btn-close" onclick="window.close()">Close</button></div>
  <div class="receipt">
  <div style="text-align:center;font-family:'Playfair Display',serif;white-space:pre-line"><strong>Nations Prayer Mountain</strong><br/>P.O BOX 8085 Kampala Ug<br/><span style="font-family:Times New Roman,serif;font-size:13px">TEL: +256706695466 / +256771930796</span><br/>Email: info@worldtrumpetmission.org<br/><strong>Funds Receipt</strong></div>
  <div style="display:flex;justify-content:space-between;margin-top:8px;border-bottom:1px solid #111"><div>${new Date(r.createdAt).toLocaleString()}</div><div>No: ${r.receiptNumber}</div></div>
  <div style="margin-top:8px;border-bottom:1px solid #111;padding-bottom:6px"><div style="font-weight:700">With thanks from:</div><div>${r.customerName || '—'}</div><div style="margin-top:8px;font-weight:700">Contact:</div><div>${r.customerContact || '—'}</div></div>
  <table style="margin-top:10px;width:100%"><thead><tr><th style="text-align:left">Item</th><th style="text-align:left">Description</th><th style="text-align:right">Amount</th></tr></thead><tbody>${items}</tbody></table>
  <div style="display:flex;justify-content:space-between;font-weight:700;border-top:1px solid #111;margin-top:10px;padding-top:6px"><div>Total</div><div>${formatUGX(r.total)}</div></div>
  <div style="display:flex;justify-content:space-between;margin-top:8px;padding-top:6px;border-top:1px solid #111"><div style="font-weight:700">Served By:</div><div>${r.servedBy || '—'}</div></div>
  <div style="text-align:center;margin-top:12px;font-style:italic">May the Lord Answer your Prayers</div>
  </div></body></html>`;
}

export default function ReceiptPreview({ receipt }){
  if(!receipt) return <div>No preview</div>;

  function openPopup(){
    const html = generateReceiptHTML(receipt);
    const w = window.open('','qbo_receipt_preview','width=420,height=750,scrollbars=yes');
    if(!w){ alert('Popup blocked. Allow pop-ups.'); return; }
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  return (
    <div style={{display:'flex', gap:12, alignItems:'center'}}>
      <button className="btn btn-accent" onClick={openPopup}>Open Preview</button>
      <div className="card" style={{display:'inline-block'}}>
        <div className="receipt-paper" style={{width:200}}>
          <div className="receipt-header"><strong>Nations Prayer Mountain</strong><div>P.O BOX 8085 Kampala Ug</div><div className="tel">TEL: +256706695466/+256771930796</div><div>Email: info@worldtrumpetmission.org</div><div style={{fontWeight:700}}>Funds Receipt</div></div>
          <div style={{fontSize:12, marginTop:8}}>No: {receipt.receiptNumber} • {new Date(receipt.createdAt).toLocaleString()}</div>
          <div style={{marginTop:8}}><div style={{fontWeight:700}}>With thanks from:</div><div>{receipt.customerName || '—'}</div><div style={{fontWeight:700, marginTop:6}}>Contact:</div><div>{receipt.customerContact || '—'}</div></div>
          <div style={{marginTop:8, fontWeight:700}}>Total: {new Intl.NumberFormat('en-UG',{style:'currency',currency:'UGX',maximumFractionDigits:0}).format(receipt.total)}</div>
          <div style={{marginTop:6}}>Served By: {receipt.servedBy || '—'}</div>
          <div style={{textAlign:'center', marginTop:8}}>May the Lord Answer your Prayers</div>
        </div>
      </div>
    </div>
  )
}

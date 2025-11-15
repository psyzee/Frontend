import React from 'react';

export default function ReceiptList({ receipts, onPreview, page, setPage, totalPages }){
  return (
    <div>
      <div style={{overflowX:'auto'}}>
        <table style={{width:'100%', borderCollapse:'collapse'}}>
          <thead style={{fontSize:13, color:'#444'}}>
            <tr>
              <th style={{textAlign:'left', padding:8}}>Date</th>
              <th style={{textAlign:'left', padding:8}}>Receipt #</th>
              <th style={{textAlign:'left', padding:8}}>Customer</th>
              <th style={{textAlign:'left', padding:8}}>Contact</th>
              <th style={{textAlign:'left', padding:8}}>Total</th>
              <th style={{padding:8}}></th>
            </tr>
          </thead>
          <tbody>
            {receipts.length === 0 && <tr><td colSpan={6} style={{padding:12, textAlign:'center'}}>No receipts</td></tr>}
            {receipts.map(r => (
              <tr key={r.id} style={{borderTop:'1px solid #eee'}}>
                <td style={{padding:8}}>{new Date(r.createdAt).toLocaleString()}</td>
                <td style={{padding:8}}>{r.receiptNumber}</td>
                <td style={{padding:8}}>{r.customerName}</td>
                <td style={{padding:8}}>{r.customerContact}</td>
                <td style={{padding:8}}>{new Intl.NumberFormat('en-UG',{style:'currency',currency:'UGX',maximumFractionDigits:0}).format(r.total)}</td>
                <td style={{padding:8, textAlign:'right'}}>
                  <button className="btn btn-accent" onClick={()=>onPreview(r)} style={{marginRight:8}}>🔍 Preview</button>
                  <button className="btn btn-dark" onClick={()=>onPreview(r)}>🖨️ Print</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{marginTop:12, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>Page {page} / {totalPages}</div>
        <div>
          <button className="btn btn-accent" onClick={()=>setPage(1)} style={{marginRight:8}}>⏮ First</button>
          <button className="btn btn-accent" onClick={()=>setPage(p=>Math.max(1,p-1))} style={{marginRight:8}}>◀ Prev</button>
          <button className="btn btn-accent" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} style={{marginRight:8}}>Next ▶</button>
          <button className="btn btn-accent" onClick={()=>setPage(totalPages)}>Last ⏭</button>
        </div>
      </div>
    </div>
  );
}

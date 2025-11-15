import React from 'react';

export default function Sidebar({ onConnect, onRefresh, connected }){
  return (
    <aside className="sidebar">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <img src="https://worldtrumpetmission.org/wp-content/uploads/2021/06/cropped-wtm.png" alt="logo" style={{width:56,height:56}} />
        <div>
          <div style={{fontFamily:'Playfair Display, serif', fontSize:16, fontWeight:700}}>QUICKBOOKS ONLINE RECEIPT</div>
          <div style={{fontSize:12,color:'#666'}}>Receiver</div>
        </div>
      </div>

      <div style={{marginTop:18}}>
        <button className="btn btn-accent" style={{width:'100%'}} onClick={onConnect}>🔌 Connect</button>
        <button className="btn btn-dark" style={{width:'100%', marginTop:10}} onClick={onRefresh}>🔄 Refresh Token</button>
      </div>

      <div style={{marginTop:20}}>
        <div style={{fontWeight:700}}>Support</div>
        <div style={{marginTop:8}}>📞 0740744216</div>
        <div>📞 0792168477</div>
      </div>

      <div style={{marginTop:20}}>
        Status: <strong>{connected ? 'Connected' : 'Not connected'}</strong>
      </div>
    </aside>
  );
}

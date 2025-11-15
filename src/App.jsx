import React, { useEffect, useState, useRef } from 'react';
import Sidebar from './components/Sidebar.jsx';
import ReceiptList from './components/ReceiptList.jsx';
import ReceiptPreview from './components/ReceiptPreview.jsx';
import { fetchReceipts, API_BASE_URL } from './utils/api.js';

const RECEIPTS_API_KEY = import.meta.env.VITE_RECEIPTS_API_KEY || null;

export default function App(){
  const [receipts, setReceipts] = useState([]);
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState(null);
  const [connected, setConnected] = useState(false);
  const pollRef = useRef(null);

  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(receipts.length / PAGE_SIZE));
  const pageReceipts = receipts.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  async function loadReceipts(){
    try{
      const data = await fetchReceipts(RECEIPTS_API_KEY);
      data.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));
      setReceipts(prev=>{
        const merged = data.concat(prev).reduce((acc, r)=>{
          if(!acc.find(x=>x.id===r.id)) acc.push(r);
          return acc;
        }, []);
        return merged.slice(0,50);
      });
      if(data.length) setConnected(true);
    }catch(e){
      console.error('loadReceipts', e);
    }
  }

  useEffect(()=>{
    const params = new URLSearchParams(window.location.search);
    if(params.get('connected') === 'true'){
      loadReceipts();
      window.history.replaceState({}, '', '/');
    } else {
      loadReceipts();
    }
    pollRef.current = setInterval(loadReceipts, 5000);
    return ()=> clearInterval(pollRef.current);
  },[]);

  return (
    <div className="layout">
      <Sidebar onConnect={()=>window.location=`${API_BASE_URL}/connect`} onRefresh={loadReceipts} connected={connected} />
      <div className="content">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
          <h1 style={{margin:0}}>Most recent receipts</h1>
          <div>
            <button className="btn btn-accent" onClick={loadReceipts} style={{marginRight:8}}>Manual Refresh</button>
            <a href={API_BASE_URL + '/connect'}><button className="btn btn-dark">Connect</button></a>
          </div>
        </div>

        <div className="card">
          <ReceiptList receipts={pageReceipts} onPreview={setPreview} page={page} setPage={setPage} totalPages={totalPages} />
        </div>

        <div style={{marginTop:16}}>
          {preview ? <ReceiptPreview receipt={preview} /> : <div className="card">Select a receipt to preview</div>}
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react'
import { BrowserProvider, Contract } from 'ethers'
import { COUNTER_ABI } from './utils/contractAbis'

export default function App() {
  const [provider, setProvider] = useState<any | null>(null)
  const [signer, setSigner] = useState<any | null>(null)
  const [account, setAccount] = useState<string>('')
  const [network, setNetwork] = useState<any | null>(null)
  const [contractAddress, setContractAddress] = useState<string>('')
  const [count, setCount] = useState<string>('')
  const [status, setStatus] = useState<string>('')
  const [incByValue, setIncByValue] = useState<number>(1)

  useEffect(() => {
    if ((window as any).ethereum) {
      const p = new BrowserProvider((window as any).ethereum)
      setProvider(p)
    }
  }, [])

  const connect = async () => {
    try {
      if (!(window as any).ethereum) {
        setStatus('No injected wallet found. Install MetaMask or similar.')
        return
      }
      await (window as any).ethereum.request({ method: 'eth_requestAccounts' })
      const p = new BrowserProvider((window as any).ethereum)
      setProvider(p)
      const s = await p.getSigner()
      setSigner(s)
      const addr = await s.getAddress()
      setAccount(addr)
      const net = await p.getNetwork()
      setNetwork(net)
      setStatus('Connected')
    } catch (e: any) {
      setStatus(String(e?.message ?? e))
    }
  }

  const readCount = async () => {
    if (!contractAddress) {
      setStatus('Enter contract address')
      return
    }
    try {
      const c = new Contract(contractAddress, COUNTER_ABI, provider)
      const x = await c.x()
      setCount(x.toString())
      setStatus('Read OK')
    } catch (e: any) {
      setStatus(String(e?.message ?? e))
    }
  }

  const inc = async () => {
    if (!contractAddress) {
      setStatus('Enter contract address')
      return
    }
    try {
      if (!signer) {
        setStatus('Connect a wallet first')
        return
      }
      const c = new Contract(contractAddress, COUNTER_ABI, signer)
      const tx = await c.inc()
      setStatus('Transaction sent, waiting...')
      await tx.wait()
      setStatus('inc mined')
      await readCount()
    } catch (e: any) {
      setStatus(String(e?.message ?? e))
    }
  }

  const incBy = async () => {
    if (!contractAddress) {
      setStatus('Enter contract address')
      return
    }
    try {
      if (!signer) {
        setStatus('Connect a wallet first')
        return
      }
      const c = new Contract(contractAddress, COUNTER_ABI, signer)
      const tx = await c.incBy(incByValue)
      setStatus('Transaction sent, waiting...')
      await tx.wait()
      setStatus(`incBy(${incByValue}) mined`)
      await readCount()
    } catch (e: any) {
      setStatus(String(e?.message ?? e))
    }
  }

  return (
    <div className="app">
      <h1>NFT Rental — Frontend (minimal)</h1>

      <section className="card">
        <h2>Wallet</h2>
        <div>
          <button onClick={connect}>Connect Wallet</button>
        </div>
        <div className="row">
          <div>Account: {account || '-'} </div>
          <div>Network: {network ? `${network.name} (${network.chainId})` : '-'}</div>
        </div>
      </section>

      <section className="card">
        <h2>Counter Contract (example)</h2>
        <div>
          <label>Contract address</label>
          <input
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            placeholder="0x..."
            className="wide"
          />
        </div>
        <div className="row">
          <button onClick={readCount}>Read x()</button>
          <button onClick={inc}>inc()</button>
          <input
            type="number"
            value={incByValue}
            onChange={(e) => setIncByValue(Number(e.target.value))}
            min={1}
            style={{ width: 80 }}
          />
          <button onClick={incBy}>incBy()</button>
        </div>
        <div>Count: {count || '-'}</div>
      </section>

      <section className="card">
        <h2>Status</h2>
        <div className="status">{status}</div>
      </section>

      <footer>
        <small>Tip: run your local Hardhat node (npm run node) and deploy the Counter contract, then paste its address above.</small>
      </footer>
    </div>
  )
}

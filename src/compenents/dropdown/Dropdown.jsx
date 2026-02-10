import React from 'react'
import './Dropdown.css'

const Dropdown = ({ data, setDifficultyChange }) => {
  return (
    <div className='dropdown'>
      {/* ÖNEMLİ: onChange olayı olmazsa seçim yukarı gitmez! */}
      <select onChange={e => setDifficultyChange(e.target.value)} className='dropdown-select'>
        <option value="">Zorluk Seçiniz...</option>
        {
            data.map((dt, i) => (
                <option key={i} value={dt}>{dt}</option>
            ))
        }
      </select>
    </div>
  )
}

export default Dropdown
import React from 'react'

export default function Alerts(props) {
  return (
    props.alert &&<div className={`alert alert-${props.alert.type} alert-dismissable fade show`} role='alert'>
      <strong>{props.alert.type} </strong>:{props.alert.msg}

      <button type='button' className='btn-close' data-bs-dismiss="alert" aria-label='close'></button>
    </div>
  )
}

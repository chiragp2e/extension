import React from 'react'

export default function NewPassword() {
  
  return (
    <>
    <div className="mb-3">
    <h1>Sign up</h1>
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
        <input type="password" className="form-control" id="exampleInputPassword1" value={password}
        onChange={handlePasswordChange}
        required/>
      </div>
      <div className="mb-3">
        <label htmlFor="exampleInputPassword2" className="form-label">Confirm Password</label>
        <input type="password" className="form-control" id="exampleInputPassword2" value={confirmPassword}
        onChange={handleConfirmPasswordChange}
        required />
      </div>
      <div className="d-flex justify-content-center align-items-center">
        <button type="submit" className="btn btn-primary">Submit</button>
       
      </div>
      {errorMessage && errorMessage.split('\n').map((error, index) => (
        <p key={index} className="error">{error}</p>
      ))}
    </form>
  </div>
    </>
  )
}

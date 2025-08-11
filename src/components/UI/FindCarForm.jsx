import React from 'react';
import '../../styles/find-car-form.css';
import { Form, FormGroup } from 'reactstrap';

const FindCarForm = () => {
  return (
    <Form   className='form'>
      <div className='d-flex align-items-center justify-content-between flex-wrap'>
        <FormGroup className='form__group'>
          <label htmlFor="fromAddress">From Address</label>
          <input type="text" id="fromAddress" placeholder='From Address' required />
        </FormGroup>
        <FormGroup className='form__group'>
          <label htmlFor="toAddress">To Address</label>
          <input type="text" id="toAddress" placeholder='To Address' required />
        </FormGroup>
        <FormGroup className='form__group'>
          <label htmlFor="journeyDate">Journey Date</label>
          <input type="date" id="journeyDate" required />
        </FormGroup>
        <FormGroup className='form__group'>
          <label htmlFor="journeyTime">Journey Time</label>
          <input type="time" id="journeyTime" required />
        </FormGroup>
        <FormGroup className='select__group'>
          <label htmlFor="carType">Car Type</label>
          <select name="carType" id="carType">
            <option value="ac">AC Car</option>
            <option value="non-ac">Non AC Car</option>
          </select>
        </FormGroup>
        <FormGroup className='form__group'>
          <button type="submit" className="btn find__car-btn">Find Car</button>
        </FormGroup>
      </div>
    </Form>
  );
}

export default FindCarForm;

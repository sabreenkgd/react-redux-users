import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setFruit } from '../slices/fruitsSlice'

const Contact = () => {
  const [fruit, setFruitInfo] = useState('');

  const dispatch = useDispatch();

  const addFruit = () => {
    dispatch(setFruit(fruit));
  };

  return (
    <div>
        <h1>Contact</h1>
        <input type="text" placeholder='Enter a fruit' onChange={(e) => setFruitInfo(e.target.value)} />
        <button onClick={addFruit}>Add fruit</button>
    </div>
  );
};

export default Contact
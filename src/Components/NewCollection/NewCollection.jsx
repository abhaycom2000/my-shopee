import React, { useContext, useEffect, useState } from 'react'
import './NewCollection.css'
import { Item } from '../Item/Item'
import { ShopContext } from '../../Context/ShopContext'

const NewCollection = () => {
    const { PORT } = useContext(ShopContext)

    const [new_collection, setNew_Collection] = useState([])

    useEffect(() => {
        fetch(`${PORT}/newcollections`)
            .then((response) => response.json())
            .then((data) => setNew_Collection(data))
    }, [])

    return (
        <div className='new-collection'>
            <h1>NEW COLLECTION</h1>
            <hr />
            <div className="collections">
                {
                    new_collection.map((item, index) => {
                        return <Item key={index} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                    })
                }
            </div>
        </div>
    )
}

export default NewCollection
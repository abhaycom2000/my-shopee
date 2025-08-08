import React, { useContext, useEffect, useState } from 'react'
import './Popular.css'
import { Item } from '../Item/Item'
import { ShopContext } from '../../Context/ShopContext'

const Popular = () => {
    const { PORT } = useContext(ShopContext)

    const [popularProduct, setPopularProduct] = useState([]);

    useEffect(() => {
        fetch(`${PORT}/popularinwomen`)
            .then((response) => response.json())
            .then((data) => setPopularProduct(data))
    }, [])

    return (
        <div className='popular'>
            <h1>POPULAR IN WOMEN</h1>
            <hr />
            <div className="popular-item">
                {popularProduct.map((item, index) => {
                    return <Item key={index} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                })}
            </div>
        </div>
    )
}

export default Popular
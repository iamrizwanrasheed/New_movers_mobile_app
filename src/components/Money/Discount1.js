import React from 'react';
import { Discount } from './Discount';

export default class Discount1 extends React.Component {
    constructor(props) {
        super(props)
    }

    onChangeTextHandler = (value, type) => {
        if (type == 'type') {
            this.props.onChangeTextHandler(value, 'discount_type')
        }
        if (type == 'amount') {
            this.props.onChangeTextHandler(value, 'discount_amount')
        }
        if (type == 'notes') {
            this.props.onChangeTextHandler(value, 'discount_notes')
        }
    }

    render() {
        const { amount, notes, discountType, discount, permissions, isComplete } = this.props;
        return (
            <Discount
                amount={amount}
                notes={notes}
                discountType={discountType}
                discount={discount}
                permissions={permissions}
                isComplete={isComplete}
                onChangeTextHandler={this.onChangeTextHandler}
            />
        )
    }
};
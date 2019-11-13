import React from 'react';
import { Discount } from './Discount';

export default class Discount1 extends React.Component {
    constructor(props) {
        super(props)
    }

    onChangeTextHandler = (value, type) => {
        if (type == 'type') {
            this.props.onChangeTextHandler(value, 'discount_type3')
        }
        if (type == 'amount') {
            this.props.onChangeTextHandler(value, 'discount_amount3')
        }
        if (type == 'notes') {
            this.props.onChangeTextHandler(value, 'discount_notes3')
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
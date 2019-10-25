import React from 'react';
import { Discount } from './Discount';

export default class Discount2 extends React.Component {
    constructor(props) {
        super(props)
    }

    onChangeTextHandler = (value, type) => {
        if (type == 'type') {
            this.props.onChangeTextHandler(value, 'discount_type2')
        }
        if (type == 'amount') {
            this.props.onChangeTextHandler(value, 'discount_amount2')
        }
        if (type == 'notes') {
            this.props.onChangeTextHandler(value, 'discount_notes2')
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
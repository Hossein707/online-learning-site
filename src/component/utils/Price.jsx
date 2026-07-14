import { NumberFormatBase, useNumericFormat } from "react-number-format"

const persianNumeral = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function CustomNumeralNumericFormat(props) {
    const { format, removeFormatting, ...rest } = useNumericFormat(props);

    const _format = (val) => {
        const _val = format(val);
        return _val.replace(/\d/g, ($1) => persianNumeral[Number($1)]);
    };

    const _removeFormatting = (val) => {
        const _val = val.replace(new RegExp(persianNumeral.join('|'), 'g'), ($1) =>
            persianNumeral.indexOf($1),
        );

        return removeFormatting(_val);
    };

    return (
        <NumberFormatBase displayType="text" format={_format} removeFormatting={_removeFormatting} {...rest} />
    )
}
export default CustomNumeralNumericFormat;



// export function CardExpiry(props) {
//     const { format, removeFormatting, ...rest } = useNumericFormat(props);

//     format = (val) => {
//         if (val === '') return '';
//         let hour = val.substring(0, 2);
//         const minutes = val.substring(2, 4);
//         const seconds = val.substring(4, 6);
//         return val.replace(/\d/g, () => persianNumeral[Number()]);
//     }



// return `${hour}:${minutes}:${seconds}`;


//     const _format = (val) => {
//         const _val = format(val);
//         return _val.replace(/\d/g, ($1) => persianNumeral[Number($1)]);
//     };

//     const _removeFormatting = (val) => {
//         const _val = val.replace(new RegExp(persianNumeral.join('|'), 'g'), ($1) =>
//             persianNumeral.indexOf($1),
//         );
//         return removeFormatting(_val);
//     };


//     return <NumberFormatBase displayType="text" format={format} removeFormatting={_removeFormatting} {...rest} />;




// };

// return <NumberFormatBase {...props} format={format} />;
//   }



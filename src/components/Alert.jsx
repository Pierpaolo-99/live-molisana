export default function Alert({ type, children }) {

    console.log(type, children);

    return (
        <div className={`alert ${type} || 'alert-info'`}>
            {children || 'This is an alert'}
        </div>
    )
}
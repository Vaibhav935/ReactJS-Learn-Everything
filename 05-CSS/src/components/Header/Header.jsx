import styles from'../Header/Header.module.css'

function Header(){

    console.log(styles)

    return (
        <div id={styles.head}>
            <h1>Sheryians</h1>
            <button className={styles.btn}>Apply now</button>
        </div>
    )
}

export default Header;
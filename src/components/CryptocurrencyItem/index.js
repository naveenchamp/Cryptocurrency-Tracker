import './index.css'

const CryptocurrencyItem = props => {
  const {cryptoItemDetails} = props
  const {currencyName, currencyLogo, euroValue, usdValue} = cryptoItemDetails

  return (
    <li className="cryptocurrency-item">
      <div className="crypto-info">
        <img src={currencyLogo} alt={currencyName} className="crypto-logo" />
        <p className="crypto-name" data-testid="currency-name">
          {currencyName}
        </p>
      </div>
      <div className="crypto-values">
        <p className="crypto-usd">{usdValue}</p>
        <p className="crypto-euro">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem

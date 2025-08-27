import {Component} from 'react'
import Loader from 'react-loader-spinner'
import CryptocurrencyItem from '../CryptocurrencyItem'
import './index.css'

class CryptocurrenciesList extends Component {
  state = {cryptoData: [], isLoading: true}

  componentDidMount() {
    this.getCryptoDetails()
  }

  async getCryptoDetails() {
    try {
      const response = await fetch(
        'https://apis.ccbp.in/crypto-currency-converter',
      )
      if (response.ok) {
        const data = await response.json()
        const updateData = data.map(eachItem => ({
          id: eachItem.id,
          currencyName: eachItem.currency_name,
          currencyLogo: eachItem.currency_logo,
          euroValue: eachItem.euro_value,
          usdValue: eachItem.usd_value,
        }))
        this.setState({cryptoData: updateData, isLoading: false})
      } else {
        console.error('Failed to fetch cryptocurrency details')
      }
    } catch (error) {
      console.error(
        'Error occurred while fetching cryptocurrency details:',
        error,
      )
    }
  }

  render() {
    const {cryptoData, isLoading} = this.state

    return (
      <div className="cryptocurrencies-container">
        <div className="header">
          <h1 className="title">Cryptocurrency Tracker</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
            alt="cryptocurrency"
            className="image"
          />
        </div>

        {isLoading ? (
          <div data-testid="loader" className="loader-container">
            <Loader type="Rings" color="#ffffff" height={80} width={80} />
          </div>
        ) : (
          <ul className="crypto-list">
            <li className="crypto-list-header">
              <div className="crypto-info">
                <p className="crypto-name">Coin Type</p>
              </div>
              <div className="crypto-values">
                <p className="crypto-usd">USD</p>
                <p className="crypto-euro">EURO</p>
              </div>
            </li>
            {cryptoData.map(item => (
              <CryptocurrencyItem key={item.id} cryptoItemDetails={item} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default CryptocurrenciesList

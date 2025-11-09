const Notification = props => {
  //  Write your code here.
  const {notificationContainer, srcImg, classImg, name, classHeading} = props
  return (
    <div className={notificationContainer}>
      <img className={classImg} src={srcImg} />
      <p className='p'>{name}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='container'>
    <h1 className='heading'>Notifications</h1>
    <Notification
      notificationContainer='Information'
      srcImg='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
      classImg='img'
      name='Information Message'
    />
    <Notification
      notificationContainer='Success'
      srcImg='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
      classImg='img'
      name='Success Message'
    />
    <Notification
      notificationContainer='Warning'
      srcImg='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
      classImg='img'
      name='Warning Message'
    />
    <Notification
      notificationContainer='Danger'
      srcImg='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
      classImg='img'
      name='Error Message'
    />
  </div>
)

ReactDOM.render(element, document.getElementById('root'))

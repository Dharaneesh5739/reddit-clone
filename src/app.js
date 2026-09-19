const profileButton = document.querySelector('.profile-button')
const profileMenu = document.querySelector('.profile-menu')

profileButton.addEventListener('click', () => {
  const isOpen = profileMenu.hidden
  profileMenu.hidden = !isOpen
  profileButton.setAttribute('aria-expanded', String(isOpen))
})

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelector('.tab.active').classList.remove('active')
    document.querySelector('.tab[aria-selected="true"]').setAttribute('aria-selected', 'false')
    tab.classList.add('active')
    tab.setAttribute('aria-selected', 'true')
  })
})

document.querySelectorAll('.post').forEach((post) => {
  const score = post.querySelector('[data-score]')
  let vote = 0
  post.querySelectorAll('[data-vote]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextVote = button.dataset.vote === 'up' ? 1 : -1
      vote = vote === nextVote ? 0 : nextVote
      post.querySelector('.vote.up').classList.toggle('selected', vote === 1)
      post.querySelector('.vote.down').classList.toggle('selected', vote === -1)
      score.textContent = (Number(score.dataset.score) + vote).toLocaleString()
    })
  })
  post.querySelector('.save-button').addEventListener('click', (event) => {
    const saved = event.currentTarget.classList.toggle('saved')
    event.currentTarget.lastChild.textContent = saved ? ' Saved' : ' Save'
  })
})
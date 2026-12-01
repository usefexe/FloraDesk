export function closeModal(){

    const modal = document.getElementById('add-plant-overlay')

    const buttons = modal.querySelectorAll(
        '#close-modal-btn, #cancel-modal-btn'
    )

    buttons.forEach(btn => {

        btn.addEventListener('click', () => {
            modal.remove()
        })

    })

}
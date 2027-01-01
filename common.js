// ------ D R A G G A B L E -------
function Drag() {
    var selected = null, // Object of the element to be moved
        x_pos = 0,
        y_pos = 0, // Stores x & y coordinates of the mouse pointer
        x_elem = 0,
        y_elem = 0; // Stores top, left values (edge) of the element
    var dragSelector = '.mydrg, ._mydrg, ._mydrg_';
    
    // Will be called when user starts dragging an element
    function _drag_init(elem) {
        // Store the object of the element which needs to be moved
        selected = elem;
        x_elem = x_pos - selected.offsetLeft;
        y_elem = y_pos - selected.offsetTop;
    }

    // Will be called when user dragging an element
    function _move_elem(e) {
        x_pos = e.pageX;
        y_pos = e.pageY;
        if (selected !== null) {
            selected.style.left = (x_pos - x_elem) + 'px';
            selected.style.top = (y_pos - y_elem) + 'px';
        }
    }

    // Destroy the object when we are done
    function _destroy() {
        selected.removeEventListener('lostpointercapture', _destroy);
        selected = null;
    }

    // Bind the functions...
    document.addEventListener('pointerdown', function(e) {e.stopPropagation();
        if (e.button != 0 || !e.target.closest(dragSelector)) return;
        if (e.target.matches('._mydrg') && e.ctrlKey) return;
        if (e.target.matches('._mydrg_') && !e.ctrlKey) return;
        if (e.target.style.cssText.includes('scale'))  e.target.style.transition = '';
        _drag_init(e.target);
        e.target.setPointerCapture(e.pointerId);
        e.target.addEventListener( 'lostpointercapture',  _destroy, {once: true} );
    })
    document.addEventListener('dragstart', (e) => {
         if (e.target.closest(dragSelector)) {
              e.preventDefault();
         }
    });

    document.onpointermove = _move_elem;
}



 // ------ S C A L E ------ //
  var count;
  function Scale(e, img) {
   e.preventDefault();
     if(img.style.transform=='') count = 1;
     else count = Number(img.style.transform.match(/\((.*)\)/)[1]);
     if(e.deltaY>0){
        count=1.1*count;
        img.style.transform='scale(' +count+ ')';
        img.style.transition = "all 0.3s";
     }
     if(e.deltaY<0){
         count=count/1.1;
         img.style.transform='scale(' +count+ ')';
         img.style.transition = "all 0.3s";
     }
  }

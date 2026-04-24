var um_scriptSource = (function() {
    var scripts = document.getElementsByTagName('script'),
        script  = scripts[scripts.length - 1];
    if (script.getAttribute.length !== undefined) {
        return script.src;
    }
    return script.getAttribute('src', -1);
}());

function SendToFriend() {
	var where = window.location.href;
	src_home = um_scriptSource.substring(0, um_scriptSource.indexOf("/", 10)) + "/";
	src_home = src_home.replace('javascript/','/');
	location.href = src_home + "index.php?where=" + encodeURIComponent(where) + "&send_to_friend=form";
}
function PrintablePage(page_id) {
	var page_location = "";
	if(window.location.search=="") {
		page_location = "?printable_version=true";
	} else {
		page_location = window.location.search+"&printable_version=true";
	}
	var printable_version = window.open(page_location,'','')
	printable_version.focus();
}
function swap_style_over(my_item) {
	my_item.className = 'ruled' ;
}
function swap_style_out(my_item) {
	my_item.className = '' ;
}
startList = function() {
 if(navRoot = document.getElementById("nav")) {
  for (var i=0; i<navRoot.childNodes.length; i++) {
   var node = navRoot.childNodes[i];
   if (node.nodeName=="LI") {
    node.onmouseover=function() {
     this.className+=" over";
    }
    node.onmouseout=function() {
     this.className=this.className.replace(" over", "");
    }
   }
  }
 }
}
//window.onload=startList;

function addLoadEvent(func) {
	var oldonload = window.onload;
	if (typeof window.onload != "function") {
		window.onload = func;
	} else {
		window.onload = function () {
			oldonload();
			func();
		}
	}
}
addLoadEvent(function () {
  self.focus();
});
addLoadEvent(startList);

function showHideDiv(id) {
	var el = document.getElementById(id);
	if (el) {
		el.style.display = (el.style.display === 'none') ? 'block' : 'none';
	}
}


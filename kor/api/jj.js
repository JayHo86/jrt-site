$(function () {
    /* jj_add */

    function dataValueCheck(el) {
        if (el.value.trim().length) {
            if (!el.checkValidity()) {
                return false;
            } else {
                return el.checkValidity();
            }
        } else {
            return false;
        }
    }

    function jform_action() {
        let jform_btn = document.querySelector('.jform_btn'),
            form_company = document.querySelector('#form_company'),
            form_local = document.querySelector('#address_01'),
            form_local_02 = document.querySelector('#address_02'),
            form_local_03 = document.querySelector('#address_03'),
            form_email = document.querySelector('#form_email'),
            form_tel = document.querySelector('#form_tel'),
            form_content = document.querySelector('#form_content'),
            form_name = document.querySelector('#form_name'),
            pw = document.querySelector('#pw'),
            pw_check = document.querySelector('#pw_check');

        if (jform_btn) {

            jform_btn.addEventListener('click', function () {
                if (!dataValueCheck(form_name)) {
                    alert('성함을 입력해주세요');
                    return false;
                }
                if (!dataValueCheck(form_tel)) {
                    alert('연락처를 입력해주세요');
                    return false;
                }
                if (!dataValueCheck(form_email)) {
                    alert('이메일을 입력해주세요');
                    return false;
                }
                if (!dataValueCheck(form_local) || !dataValueCheck(form_local_02) || !dataValueCheck(form_local_03)) {
                    alert('지역을 선택해주세요');
                    return false;
                }
                if (!dataValueCheck(form_company)) {
                    alert('회사명을 입력해주세요');
                    return false;
                }
                if (!dataValueCheck(form_content)) {
                    alert('문의사항을 입력해주세요');
                    return false;
                }
                if (!dataValueCheck(pw)) {
                    alert('비밀번호를 입력해주세요');
                    return false;
                }
                if (!dataValueCheck(pw_check)) {
                    alert('확인 비밀번호를 입력해주세요');
                    return false;
                }
                if (pw.value !== pw_check.value) {
                    alert('비밀번호를 확인해주세요');
                    return false;
                }

                if (confirm('문의를 접수하시겠습니까?')) {
                    $('.jform_btn').val('전송중');
                    $('.jform_btn').addClass('disabled');
                    $('#jform').submit();
                } else {
                    $('.jform_btn').val('문의 보내기')
                    $('.jform_btn').removeClass('disabled');
                    return false;
                }

            })
        }
    }

    if (document.querySelector('#form_company')) {
        jform_action();
    }

    $('.btn_download').click(function () {
        let data = {
            'data_type': $(this).attr('data-type'),
            'data_id': $(this).attr('data-id'),
            'data_file_id': $(this).attr('data-file-id'),
            'data_file_name': $(this).attr('data-file-name')
        }

        $.ajax({
            type: "post",
            url: "../api/api_download.php",
            data: data,
            dataType: "json",
        });
    })

    function privacy_list() {
        let privacy_list = document.querySelectorAll('.privacy_list')
        if (privacy_list) {
            privacy_list.forEach(element => {
                element.addEventListener('click',function(){
                    this.nextElementSibling.classList.toggle('active');
                })
                element.nextElementSibling.addEventListener('click',function(e){
                    if(e.target.className == 'bg') {
                        this.classList.remove('active');
                    }
                });
            });
        }
    }

    privacy_list();

})
